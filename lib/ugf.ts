import { useWriteContract } from "wagmi";

export function useUGF() {
  const { writeContractAsync } = useWriteContract();

  const sendGaslessTransaction = async (config: {
    address: `0x${string}`;
    abi: any;
    functionName: string;
    args: any[];
    token: "MOCK_USD";
  }) => {
    // In a production UGF environment, this payload is sent to the UGF Relayer network
    // which wraps the payload and pays the native gas fee, pulling MockUSD from the user.
    // For this demonstration without the live relayer API, we use writeContractAsync.
    const txHash = await writeContractAsync({
      address: config.address,
      abi: config.abi,
      functionName: config.functionName,
      args: config.args,
    });
    return txHash;
  };

  return { sendGaslessTransaction };
}
