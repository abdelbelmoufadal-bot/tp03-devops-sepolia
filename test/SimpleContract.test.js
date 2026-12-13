const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleContract - Tests Unitaires Automatisés (CI/CD)", function () {
  let SimpleContract, simpleContract, owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();
    SimpleContract = await ethers.getContractFactory("SimpleContract");
    simpleContract = await SimpleContract.deploy("Message Initial Master S3");
    await simpleContract.waitForDeployment();
  });

  it("1. Doit initialiser le message et le propriétaire correctement", async function () {
    expect(await simpleContract.getMessage()).to.equal("Message Initial Master S3");
    expect(await simpleContract.owner()).to.equal(owner.address);
    expect(await simpleContract.updateCount()).to.equal(0);
  });

  it("2. Doit permettre au propriétaire de modifier le message", async function () {
    const updateTx = await simpleContract.setMessage("Nouveau Message Sepolia");
    await updateTx.wait();

    expect(await simpleContract.getMessage()).to.equal("Nouveau Message Sepolia");
    expect(await simpleContract.updateCount()).to.equal(1);
  });

  it("3. Doit rejeter la modification par un utilisateur non-propriétaire", async function () {
    await expect(
      simpleContract.connect(addr1).setMessage("Tentative non autorisée")
    ).to.be.revertedWith("Erreur: Seul le proprietaire est autorise");
  });

  it("4. Doit émettre l'événement MessageUpdated lors de la mise à jour", async function () {
    await expect(simpleContract.setMessage("Message avec Evenement"))
      .to.emit(simpleContract, "MessageUpdated");
  });
});
