class GaragePage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('/panel/garage');
  }

  garageTitle() {
    return this.page.getByRole('heading', { name: 'Garage', exact: true });
  }

  addCarButton() {
    return this.page.getByRole('button', { name: 'Add car', exact: true });
  }
}

module.exports = GaragePage;
