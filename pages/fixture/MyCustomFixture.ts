import{test as baseTest} from "@playwright/test";

type MyFixtures = {
    fixture1:any;
}
type MyWorkerFixtures = {
  myworkerfixture1:any;
}

export const test = baseTest.extend<MyFixtures, MyWorkerFixtures>({
    fixture1:async({},use)=>{
      const fixture1 = "This is my custom fixture";
      console.log("Before using fixture1");
      await use(fixture1);
      console.log("After using fixture1");
    },
    myworkerfixture1:[async({},use)=>{
      const myworkerfixture1 = "This is my custom worker fixture";
      console.log("Before using worker fixture1");
      await use(myworkerfixture1);
      console.log("After using worker fixture1");
      
}, {scope:"worker"}]
})