#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Vec};

/// A route entry mapping a token pair to a contract
#[contracttype]
#[derive(Clone)]
pub struct Route {
    pub token_in: Address,
    pub token_out: Address,
    pub contract_id: Address,
    pub fee_bps: u32, // basis points
}

#[contract]
pub struct RouterContract;

#[contractimpl]
impl RouterContract {
    /// Find the best route for a given token pair
    /// Returns the contract address to route through
    pub fn find_best_route(
        env: Env,
        routes: Vec<Route>,
        token_in: Address,
        token_out: Address,
    ) -> Option<Route> {
        let mut best: Option<Route> = None;

        for route in routes.iter() {
            if route.token_in == token_in && route.token_out == token_out {
                match &best {
                    None => best = Some(route),
                    Some(b) => {
                        if route.fee_bps < b.fee_bps {
                            best = Some(route);
                        }
                    }
                }
            }
        }

        best
    }
}
