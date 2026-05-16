// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract FlowFundBadge is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;
    address public donationContract;

    // Tiers: 1 = Bronze, 2 = Silver, 3 = Gold
    mapping(address => uint8) public donorTiers;

    event BadgeMinted(address indexed donor, uint8 tier, uint256 tokenId);

    constructor() ERC721("FlowFund Supporter", "FFB") Ownable(msg.sender) {}

    function setDonationContract(address _donationContract) external onlyOwner {
        donationContract = _donationContract;
    }

    modifier onlyDonationContract() {
        require(msg.sender == donationContract, "Only donation contract can mint");
        _;
    }

    function mintBadge(address user, uint8 tier, string memory uri) external onlyDonationContract {
        require(tier > 0 && tier <= 3, "Invalid tier");
        
        // Upgrade tier if applicable, or mint first time
        if (donorTiers[user] == 0 || tier > donorTiers[user]) {
            donorTiers[user] = tier;
            
            uint256 tokenId = _nextTokenId++;
            _safeMint(user, tokenId);
            _setTokenURI(tokenId, uri);
            
            emit BadgeMinted(user, tier, tokenId);
        }
    }

    function hasBadge(address user) external view returns (bool) {
        return donorTiers[user] > 0;
    }

    function donorTier(address user) external view returns (uint8) {
        return donorTiers[user];
    }
}
