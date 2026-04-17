const { SorobanRpc, Networks, Contract, TransactionBuilder, BASE_FEE, Keypair } = require('@stellar/stellar-sdk');

const server = new SorobanRpc.Server(
  process.env.SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org'
);

const networkPassphrase = process.env.NETWORK_PASSPHRASE || Networks.TESTNET;

/**
 * Invoke a Soroban contract function (read-only simulation)
 */
async function simulateContractCall(contractId, method, args = []) {
  const contract = new Contract(contractId);
  const account = await server.getAccount(process.env.SERVER_PUBLIC_KEY || 'GAAZI4TCR3TY5OJHCTJC2A4QSY6CJWJH5IAJTGKIN2ER7LBNVKOCCWN');

  const tx = new TransactionBuilder(account, {
    fee: BASE_FEE,
    networkPassphrase,
  })
    .addOperation(contract.call(method, ...args))
    .setTimeout(30)
    .build();

  const result = await server.simulateTransaction(tx);
  return result;
}

/**
 * Submit a signed transaction to the network
 */
async function submitTransaction(xdr) {
  const tx = TransactionBuilder.fromXDR(xdr, networkPassphrase);
  const result = await server.sendTransaction(tx);
  return result;
}

module.exports = { server, simulateContractCall, submitTransaction, networkPassphrase };
