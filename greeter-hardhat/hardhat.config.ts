import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
require('dotenv').config();

const { METAMASK_PRIVATE_KEY, CELO_SEPOLIA_URL, ETHERSCAN_API_KEY } = process.env;

const config: HardhatUserConfig = {
  solidity: "0.8.30",

  networks: {
    "celo-sepolia": {
      url: `${CELO_SEPOLIA_URL}`,
      accounts: [`${METAMASK_PRIVATE_KEY}`],
    },
  },
  etherscan: {
    apiKey: {
      "celo-sepolia": `${ETHERSCAN_API_KEY}`,
    },
  },
};

export default config;
