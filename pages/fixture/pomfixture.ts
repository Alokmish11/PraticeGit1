import{ test as basetest} from "@playwright/test"
import { LoginPage } from "../LoginPage"
import { HomePages } from "../HomePages";
import { CartPage } from "../CartPage";

type pomfixture = {
  loginpage : LoginPage;
  homepage:HomePages;
  cartpage:CartPage;

}

export const test = basetest.extend<pomfixture>({
  loginpage:async({page},use)=>{
    const loginpage = new LoginPage(page);
    await use(loginpage);
  },
  homepage:async({page},use)=>{
    const homepage = new HomePages(page);
    await use(homepage);
  },
  cartpage:async({page},use)=>{
    const cartpage = new CartPage(page);
    await use(cartpage);
  }
})