class LoginPage {


    constructor(page) {
        this.page = page;
        this.email = page.locator('[name="email"]');
        this.checkbox = page.getByLabel("Check me out if you Love IceCreams!")
        this.radio = page.getByLabel("Employed");
        this.dropdown = page.getByLabel("Gender");
        this.password = page.getByPlaceholder("Password");
        this.submit = page.getByRole("button", { name: "Submit" });

    }

    async goTo() {
        await this.page.goto("https://rahulshettyacademy.com/angularpractice/");
    }

    async validLogin(username, password) {

        await this.email.fill(username)
        await this.checkbox.click();
        await this.radio.check();
        await this.dropdown.selectOption("Female");
        await this.password.fill(password);
        await this.submit.click();

    }
}
module.exports = { LoginPage };
