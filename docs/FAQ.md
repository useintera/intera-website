# FAQ

### Can I use Intera today?
Not for real funds. The website has a route simulator and a demo API key page. No wallet is connected and no funds move.

### Who holds the assets?
The agent does. Assets stay in the agent's wallet until the agent signs an operation. Intera never holds private keys.

### How is a route chosen?
By the final amount received, after route fees and network costs are deducted.

### Do I need gas tokens on every network?
No. In this design, network costs are taken from the asset being sent.

### What if the price moves?
Each offer expires quickly, and the agent can set a minimum. If the result would fall below it, the operation is cancelled.

### Is there an Intera token?
Not yet. A launch on Robinhood Chain is planned, but no token is available and nothing is for sale. There is no presale. Any token using the name before an address is published on the [official token page](https://useintera.github.io/intera-website/token.html) and on [@useintera](https://x.com/useintera) is not ours.

### Is Intera part of Robinhood?
No. Intera is an independent project and is not affiliated with or endorsed by Robinhood.

### Has Intera been audited?
Not yet, because there is no live contract or service to audit. An independent review will be completed and published before any mainnet release.

### How do I report a security issue?
Follow [SECURITY.md](../SECURITY.md). Please do not open a public issue.

### Where do I get updates?
On [@useintera](https://x.com/useintera) and in this repository.
