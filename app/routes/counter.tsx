import type { Route } from "./+types/counter";
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import { useWallet } from "@solana/wallet-adapter-react";
import { Header } from "~/components/Header";
import { useProgram } from "~/solana/useProgram";
import { useEffect, useState } from "react";
import { Keypair, PublicKey } from "@solana/web3.js";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Counter | Solana Program" },
    { name: "description", content: "Counter DApp" },
  ];
}

const Component = () => {
  const { connected, publicKey, signTransaction, sendTransaction } = useWallet();
  const { programId, initializeSendAndConfirm, incrementSendAndConfirm, decrementSendAndConfirm, resetSendAndConfirm, getCounter, deriveCounter } = useProgram();
  const [counterValue, setCounterValue] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!connected || !publicKey) return;

    const fetchCounter = async () => {
      try {
        const [counterPubkey] = deriveCounter({ owner: publicKey }, programId!);
        const counter = await getCounter(counterPubkey);
        setCounterValue(counter.count);
      } catch (err) {
        console.error("Failed to fetch counter:", err);
        setCounterValue(null);
      }
    };

    fetchCounter();
  }, [connected, publicKey, programId, deriveCounter, getCounter]);

  const handleInitialize = async () => {
    if (!connected || !publicKey || !programId) return;
    setLoading(true);
    setError(null);

    try {
      const feePayer = Keypair.generate();
      const owner = Keypair.generate();

      const result = await initializeSendAndConfirm(
        {
          signers: {
            feePayer,
            owner,
          },
        },
        []
      );

      if (result.error) {
        setError(result.error.message);
      } else {
        // Refresh counter value
        const [counterPubkey] = deriveCounter({ owner: publicKey }, programId);
        const counter = await getCounter(counterPubkey);
        setCounterValue(counter.count);
      }
    } catch (err) {
      setError("Failed to initialize counter");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleIncrement = async () => {
    if (!connected || !publicKey || !programId || counterValue === null) return;
    setLoading(true);
    setError(null);

    try {
      const feePayer = Keypair.generate();
      const owner = Keypair.generate();

      const result = await incrementSendAndConfirm(
        {
          signers: {
            feePayer,
            owner,
          },
        },
        []
      );

      if (result.error) {
        setError(result.error.message);
      } else {
        // Refresh counter value
        const [counterPubkey] = deriveCounter({ owner: publicKey }, programId);
        const counter = await getCounter(counterPubkey);
        setCounterValue(counter.count);
      }
    } catch (err) {
      setError("Failed to increment counter");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDecrement = async () => {
    if (!connected || !publicKey || !programId || counterValue === null) return;
    setLoading(true);
    setError(null);

    try {
      const feePayer = Keypair.generate();
      const owner = Keypair.generate();

      const result = await decrementSendAndConfirm(
        {
          signers: {
            feePayer,
            owner,
          },
        },
        []
      );

      if (result.error) {
        setError(result.error.message);
      } else {
        // Refresh counter value
        const [counterPubkey] = deriveCounter({ owner: publicKey }, programId);
        const counter = await getCounter(counterPubkey);
        setCounterValue(counter.count);
      }
    } catch (err) {
      setError("Failed to decrement counter");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!connected || !publicKey || !programId || counterValue === null) return;
    setLoading(true);
    setError(null);

    try {
      const feePayer = Keypair.generate();
      const owner = Keypair.generate();

      const result = await resetSendAndConfirm(
        {
          signers: {
            feePayer,
            owner,
          },
        },
        []
      );

      if (result.error) {
        setError(result.error.message);
      } else {
        // Refresh counter value
        const [counterPubkey] = deriveCounter({ owner: publicKey }, programId);
        const counter = await getCounter(counterPubkey);
        setCounterValue(counter.count);
      }
    } catch (err) {
      setError("Failed to reset counter");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      <section className="body-font">
        <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium ">
              Counter DApp
            </h1>
            <p className="mb-8 leading-relaxed">
              {connected ? (
                <>
                  <p className="mb-4">Connected wallet: {publicKey?.toBase58()}</p>
                  <p className="mb-4">Program ID: {programId?.toBase58()}</p>
                  <p className="mb-4">
                    Counter value: {counterValue !== null ? counterValue : "Not initialized"}
                  </p>
                </>
              ) : (
                <p>Please connect your wallet to interact with the counter.</p>
              )}
            </p>
            <div className="flex flex-col space-y-4">
              {!connected ? (
                <WalletMultiButton />
              ) : (
                <>
                  <button
                    onClick={handleInitialize}
                    disabled={loading}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                  >
                    {loading ? "Initializing..." : "Initialize Counter"}
                  </button>
                  <button
                    onClick={handleIncrement}
                    disabled={loading || counterValue === null}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    {loading ? "Incrementing..." : "Increment"}
                  </button>
                  <button
                    onClick={handleDecrement}
                    disabled={loading || counterValue === null}
                    className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:opacity-50"
                  >
                    {loading ? "Decrementing..." : "Decrement"}
                  </button>
                  <button
                    onClick={handleReset}
                    disabled={loading || counterValue === null}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
                  >
                    {loading ? "Resetting..." : "Reset"}
                  </button>
                  <WalletDisconnectButton />
                </>
              )}
            </div>
            {error && <p className="mt-4 text-red-500">{error}</p>}
          </div>
        </div>
      </section>
    </>
  );
};

export default function Counter() {
  return (
    <WalletModalProvider>
      <Component />
    </WalletModalProvider>
  );
}