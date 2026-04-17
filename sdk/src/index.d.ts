export interface ContractCall {
  contractId: string;
  function: string;
  args?: any[];
}

export interface AggregateResult {
  success: boolean;
  callCount: number;
  result: any;
}

export interface BatchResult {
  success: boolean;
  operationCount: number;
  result: any;
}

export interface RouteResult {
  tokenIn: string;
  tokenOut: string;
  amount: string | number;
  route: any;
}

export class AggregatorClient {
  constructor(config?: { apiUrl?: string });
  aggregate(calls: ContractCall[]): Promise<AggregateResult>;
  batch(operations: ContractCall[]): Promise<BatchResult>;
}

export class DataClient {
  constructor(config?: { apiUrl?: string });
  fetchMultiple(sources: ContractCall[]): Promise<any[]>;
  fetchOne(contractId: string, fn: string, args?: any[]): Promise<any>;
}

export class RouterClient {
  constructor(config?: { apiUrl?: string });
  findBestRoute(tokenIn: string, tokenOut: string, amount: string | number): Promise<RouteResult>;
}
