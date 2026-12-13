// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SimpleContract
 * @dev Contrat intelligent pour le Projet 3 (DevOps, CI/CD et déploiement Sepolia).
 * Conçu pour valider l'exécution des tests automatisés et le pipeline GitHub Actions.
 */
contract SimpleContract {
    string private message;
    address public owner;
    uint256 public updateCount;

    event MessageUpdated(address indexed updatedBy, string oldMessage, string newMessage, uint256 timestamp);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    modifier onlyOwner() {
        require(msg.sender == owner, "Erreur: Seul le proprietaire est autorise");
        _;
    }

    constructor(string memory initialMessage) {
        owner = msg.sender;
        message = initialMessage;
        updateCount = 0;
    }

    function setMessage(string memory newMessage) external onlyOwner {
        require(bytes(newMessage).length > 0, "Erreur: Le message ne peut pas etre vide");
        string memory old = message;
        message = newMessage;
        updateCount++;
        emit MessageUpdated(msg.sender, old, newMessage, block.timestamp);
    }

    function getMessage() external view returns (string memory) {
        return message;
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Erreur: Adresse nulle invalide");
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }
}
