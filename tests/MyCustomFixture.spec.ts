import{test} from "../pages/fixture/MyCustomFixture";

test("This is my custom fixture1 test", async ({fixture1, myworkerfixture1}) => {
  console.log("fixture1");
  console.log("myworkerfixture1");
})

test("This is my custom fixture2 test", async ({fixture1}) => {
  console.log("fixture1");
})

