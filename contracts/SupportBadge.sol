// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SupportBadge is ERC721, ERC721URIStorage, Ownable {
    
    uint256 public tokenId;
    address public creatorSupportContract;
    
    // Mapping: address => has badge
    mapping(address => bool) public hasBadge;
    // Mapping: address => tier (1=Bronze, 2=Silver, 3=Gold)
    mapping(address => uint8) public donorTier;
    
    event BadgeMinted(address indexed user, uint256 indexed tokenId, uint8 tier);
    
    constructor(address _creatorSupportContract) 
        ERC721("FlowFund Support Badge", "FFB") 
        Ownable(msg.sender) 
    {
        creatorSupportContract = _creatorSupportContract;
    }
    
    /**
     * @dev Mint an NFT badge to a donor
     * @param user The donor's wallet address
     * @param tier Badge tier (1=Bronze, 2=Silver, 3=Gold)
     */
    function mintBadge(address user, uint8 tier) external {
        require(
            msg.sender == owner() || msg.sender == creatorSupportContract,
            "Not authorized"
        );
        require(tier >= 1 && tier <= 3, "Invalid tier");
        
        uint256 newTokenId = tokenId;
        tokenId++;
        
        _safeMint(user, newTokenId);
        
        // Set badge tier
        if (donorTier[user] < tier) {
            donorTier[user] = tier;
        }
        hasBadge[user] = true;
        
        emit BadgeMinted(user, newTokenId, tier);
    }
    
    /**
     * @dev Get badge tier name
     */
    function getTierName(uint8 tier) external pure returns (string memory) {
        if (tier == 1) return "Bronze Supporter";
        if (tier == 2) return "Silver Supporter";
        if (tier == 3) return "Gold Supporter";
        return "Unknown";
    }
    
    // Required overrides
    function tokenURI(uint256 _tokenId) 
        public view override(ERC721, ERC721URIStorage) 
        returns (string memory) 
    {
        return super.tokenURI(_tokenId);
    }
    
    function supportsInterface(bytes4 interfaceId)
        public view override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
