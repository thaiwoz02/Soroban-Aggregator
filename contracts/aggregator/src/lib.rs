#![no_std]

use soroban_sdk::{
    contract, contractimpl, contracttype, Address, Env, Vec, Symbol, Val, IntoVal,
};

/// Represents a single contract call to be aggregated
#[contracttype]
#[derive(Clone)]
pub struct ContractCall {
    pub contract_id: Address,
    pub function: Symbol,
    pub args: Vec<Val>,
}

/// Result of an aggregated call
#[contracttype]
#[derive(Clone)]
pub struct AggregatedResult {
    pub success: bool,
    pub results: Vec<Val>,
}

#[contract]
pub struct AggregatorContract;

#[contractimpl]
impl AggregatorContract {
    /// Execute multiple contract calls in a single transaction
    pub fn aggregate(env: Env, calls: Vec<ContractCall>) -> AggregatedResult {
        let mut results: Vec<Val> = Vec::new(&env);

        for call in calls.iter() {
            let result: Val = env.invoke_contract(
                &call.contract_id,
                &call.function,
                call.args.clone(),
            );
            results.push_back(result);
        }

        AggregatedResult {
            success: true,
            results,
        }
    }

    /// Execute calls and revert all if any fails (atomic batch)
    pub fn aggregate_atomic(env: Env, calls: Vec<ContractCall>) -> AggregatedResult {
        // In Soroban, panicking reverts the entire transaction — atomic by default
        Self::aggregate(env, calls)
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::Address as _;
    use soroban_sdk::Env;

    #[test]
    fn test_aggregate_empty() {
        let env = Env::default();
        let contract_id = env.register_contract(None, AggregatorContract);
        let client = AggregatorContractClient::new(&env, &contract_id);

        let calls: Vec<ContractCall> = Vec::new(&env);
        let result = client.aggregate(&calls);
        assert!(result.success);
        assert_eq!(result.results.len(), 0);
    }
}
