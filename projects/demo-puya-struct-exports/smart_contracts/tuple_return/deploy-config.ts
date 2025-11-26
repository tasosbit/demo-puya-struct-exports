import { AlgorandClient } from '@algorandfoundation/algokit-utils'
import { TupleReturnFactory } from '../artifacts/tuple_return/TupleReturnClient'
import { deepStrictEqual } from 'assert'

// Below is a showcase of various deployment options you can use in TypeScript Client
export async function deploy() {
  console.log('=== Deploying TupleReturn ===')

  const algorand = AlgorandClient.fromEnvironment()
  const deployer = await algorand.account.fromEnvironment('DEPLOYER')

  const factory = algorand.client.getTypedAppFactory(TupleReturnFactory, {
    defaultSender: deployer.addr,
  })

  const { appClient, result } = await factory.deploy({ onUpdate: 'append', onSchemaBreak: 'append' })

  // If app was just created fund the app account
  if (['create', 'replace'].includes(result.operationPerformed)) {
    await algorand.send.payment({
      amount: (1).algo(),
      sender: deployer.addr,
      receiver: appClient.appAddress,
    })
  }

  const method = 'hello'
  const { return: ret } = await appClient.send.hello({
    args: { name: 'world' },
  })

  console.log(`Called method ${method}, got response: ${typeof ret} ${ret}`)
  // Called method hello, got response: object 1,2,3,4
  deepStrictEqual(ret, [{ x: 1, y: 2 }, { x: 3, y: 4 }]) // fails
}
