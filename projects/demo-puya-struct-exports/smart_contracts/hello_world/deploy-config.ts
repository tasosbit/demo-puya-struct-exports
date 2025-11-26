import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { HelloWorldFactory } from "../artifacts/hello_world/HelloWorldClient";

// Below is a showcase of various deployment options you can use in TypeScript Client
export async function deploy() {
  console.log("=== Deploying HelloWorld ===");

  const algorand = AlgorandClient.fromEnvironment();
  const deployer = await algorand.account.fromEnvironment("DEPLOYER");

  const factory = algorand.client.getTypedAppFactory(HelloWorldFactory, {
    defaultSender: deployer.addr,
  });

  const { appClient, result } = await factory.deploy({ onUpdate: "append", onSchemaBreak: "append" });

  // If app was just created fund the app account
  if (["create", "replace"].includes(result.operationPerformed)) {
    await algorand.send.payment({
      amount: (1).algo(),
      sender: deployer.addr,
      receiver: appClient.appAddress,
    });
  }

  const method = "hello";
  const response = await appClient.send.hello({
    // args: { test: [{ x: 10n, y: 32n }] }, // expected to be able to use the struct
    args: { test: [[10n, 32n]] }, // instead i need to use tuple representation
  });

  console.log(
    `Called ${method} on ${appClient.appClient.appName} (${appClient.appClient.appId}) with x = 10, y = 32, received: ${response.return}`
  );
}
