import Web3 from "web3";
import ABI from "./ABI.json";

const CONTRACT_ADDRESS = "0xF5dbA78a30b352685BC7AA36d217A7288b413878";

export async function connectContract() {
    if (!window.ethereum) throw new Error("No Metamask found");

    const web3 = new Web3(window.ethereum);
    const accounts = await web3.eth.requestAccounts();
    if (!accounts || !accounts.length) throw new Error("Wallet not allowed");

    return new web3.eth.Contract(ABI, CONTRACT_ADDRESS, { from: accounts[0] });
}

export async function addLink({ url, linkId, feeInWei }) {
    const contract = await connectContract();
    return contract.methods.addLink(url, linkId, feeInWei).send();
}

export async function getLink(linkId) {
    const contract = await connectContract();
    return contract.methods.getLink(linkId).call();
}

export async function payLink(linkId, valueInWei) {
    const contract = await connectContract();
    return contract.methods.payLink(linkId).send({
        value: valueInWei
    });
}