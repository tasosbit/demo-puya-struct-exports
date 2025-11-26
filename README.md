# demo-puya-struct-exports

## custom-struct[] input/return type is not supported

Demo of struct[] input/return types not exporting struct

hello_world shows input struct[] example

tuple_return shows output struct[] example

in both cases the spec/generated client expects/outputs a tuple list and not a struct

This has come up in Algoland when we pass in a struct representing an NFT to be [created or reconfigured](https://github.com/algorandfoundation/algoland/blob/4ebf6271cfd568484e83a609eacde09801f20ad0/projects/algoland-contracts/smart_contracts/algoland/registry.algo.ts#L594) [(sdk)](https://github.com/algorandfoundation/algoland/blob/4ebf6271cfd568484e83a609eacde09801f20ad0/projects/algoland-sdk/src/sdk.ts#L536)

A variant of this has just come up in xGov in a different form, where changing a return type from `SomeState` to `tuple[SomeState, exists boolean]` causes the return type to be tuple/array of values instead of struct/object

see also deploy-config in each case:

when passing in struct[]:

```
type TestInputStruct = {
  x: uint64
  y: uint64
}

export class HelloWorld extends Contract {
  hello(test: TestInputStruct[]): uint64 {
    let sum: uint64 = 0
    for (let i: uint64 = 0; i < test.length; i++) {
      sum += test[i].x + test[i].y
    }
    return sum
  }
}
```

```
const response = await appClient.send.hello({
    // args: { test: [{ x: 10n, y: 32n }] }, // expected to be able to use the struct
    args: { test: [[10n, 32n]] }, // instead i need to use tuple representation
  });
```

when struct[] is returned:

```
export class TupleReturn extends Contract {
  hello(name: string): TestInputStruct[] {
    return [{ x: 1, y: 2 }, { x: 3, y: 4 } ]
  }
}

```

```
const method = 'hello'
  const { return: ret } = await appClient.send.hello({
    args: { name: 'world' },
  })

  console.log(`Called method ${method}, got response: ${typeof ret} ${ret}`)
  // Called method hello, got response: object 1,2,3,4
  deepStrictEqual(ret, [{ x: 1, y: 2 }, { x: 3, y: 4 }]) // fails
```


## annotation to export struct?

Tangentially related, in certain cases it would be useful to be able to somehow annotate a struct to be generated in the arc56 spec without having to create a method that returns it.

E.g. when using simulate we may have a struct XYZ that we log instead of returning, intending to parse each log line from the client. In such cases, we require struct XYZ in the spec/client and we need to add a getter that returns struct XYZ even if we do not need it.

This is a pattern used e.g. in Algoland to batch fetch 128x user objects per simulate call: [contract](https://github.com/algorandfoundation/algoland/blob/4ebf6271cfd568484e83a609eacde09801f20ad0/projects/algoland-contracts/smart_contracts/algoland/registry.algo.ts#L864) [sdk](https://github.com/algorandfoundation/algoland/blob/main/projects/algoland-sdk/src/sdk-read.ts#L126)
