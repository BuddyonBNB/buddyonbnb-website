<p align="center">
  <img src="assets/buddy_coin_transparent.png" alt="Buddy" width="180">
</p>

# Buddy – First Crypto Dog 🐾

Buddy ($BUDDY) is a community meme token deployed on **BNB Smart Chain (BSC)**, inspired by a dog named Buddy whose story was shared on the Bitcointalk forum on October 25, 2013. Buddy's real-life owner is part of the community and the project.

This repository contains the official front-end for **[buddyonbnb.org](https://buddyonbnb.org)**, built for and deployed on BNB Smart Chain.

**Before Doge, there was Buddy.**

## Technology Stack

- **Blockchain:** BNB Smart Chain (BEP-20 token)
- **Frontend:** Static HTML, CSS and JavaScript
- **Hosting:** Cloudflare

## Supported Networks

- BNB Smart Chain Mainnet (Chain ID: 56)

## Contract Addresses

| Network | Token Contract |
|---|---|
| BNB Smart Chain Mainnet | `0x4e0026b2a27f60cd7ed8bb71f9489501b1f87777` |

Trading pair on BNB Smart Chain: **BUDDY / BTCB**

## Features

- **The Buddy story:** the 2013 Bitcointalk history behind the project, kept on-site for every holder
- **Community contests:** meme, video and art contests, with every entry shown on [buddyonbnb.org/contest](https://buddyonbnb.org/contest)
- **Build the Pack:** an ambassador program that rewards members who grow the community
- **Holder safety:** one verified contract address and official links in one place, to help holders avoid fake tokens

## Repository Structure

```
index.html            Home page
story.html            The Buddy story (2013)
proof.html            Proof and holder safety
block.html            On-chain history
contest.html          Community contest page (served at /contest)
memes.html            Meme gallery and maker
play.html             Buddy games
rewards.html          Rewards and market data
press.html            Press kit
privacy.html          Privacy policy
future.min.css        Site styles
fx.bundle.js, lx.js   Site scripts
img/, brand/, fonts/  Images, logo and fonts
assets/               Repository logo
bnbconfig.json        BNB Smart Chain network + contract config
```

## Deployment

The site is static and served through Cloudflare. All on-chain references point to BNB Smart Chain Mainnet (Chain ID 56), as defined in `bnbconfig.json`.

Live data panels read from the project's public, read-only data services. Service keys are not stored in this repository (`YOUR_PUBLISHABLE_KEY` is a placeholder).

## Verify the Contract

Always check the address before you buy:
`0x4e0026b2a27f60cd7ed8bb71f9489501b1f87777` on [BscScan](https://bscscan.com/token/0x4e0026b2a27f60cd7ed8bb71f9489501b1f87777).

## Links

- Website: https://buddyonbnb.org
- X: https://x.com/BuddyonBNB
- Telegram: https://t.me/OfficialBuddyonBnB
- BscScan: https://bscscan.com/token/0x4e0026b2a27f60cd7ed8bb71f9489501b1f87777
