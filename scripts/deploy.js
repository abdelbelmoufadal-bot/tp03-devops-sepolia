const hre = require("hardhat");

async function main() {
  console.log("==================================================");
  console.log(" Demarrage du Deploiement Automatique (CI/CD) ");
  console.log(" Reseau cible :", hre.network.name);
  console.log("==================================================");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Compte deployeur :", deployer.address);

  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Solde disponible :", hre.ethers.formatEther(balance), "ETH");

  const initialMessage = "Master IA & Blockchain - Deploiement CI/CD Sepolia Reussi";
  console.log("Compilation et deploiement de SimpleContract...");

  const SimpleContract = await hre.ethers.getContractFactory("SimpleContract");
  const contract = await SimpleContract.deploy(initialMessage);
  await contract.waitForDeployment();

  const contractAddress = await contract.getAddress();
  console.log("==================================================");
  console.log("[SUCCES] Contrat deploye a l'adresse :", contractAddress);
  console.log("Lien Etherscan Sepolia : https://sepolia.etherscan.io/address/" + contractAddress);
  console.log("==================================================");
}

main().catch((error) => {
  console.error("Erreur de deploiement :", error);
  process.exitCode = 1;
});
