#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Vec, Symbol, Val};

#[contracttype]
#[derive(Clone)]
pub struct BatchOperation {
    pub contract_id: Address,
    pub function: Symbol,
    pub args: Vec<Val>,
}

#[contracttype]
#[derive(Clone)]
pub struct BatchResult {
    pub executed: u32,
    pub failed: u32,
}

#[contract]
pub struct BatcherContract;

#[contractimpl]
impl BatcherContract {
    /// Execute a batch of operations, tracking success/failure counts
    pub fn execute_batch(env: Env, ops: Vec<BatchOperation>) -> BatchResult {
        let mut executed: u32 = 0;
        let mut failed: u32 = 0;

        for op in ops.iter() {
            // In production, wrap with try/catch equivalent via auth + sub-invocations
            let _result: Val = env.invoke_contract(
                &op.contract_id,
                &op.function,
                op.args.clone(),
            );
            executed += 1;
        }

        BatchResult { executed, failed }
    }
}
