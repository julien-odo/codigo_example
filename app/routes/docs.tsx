import type { Route } from "./+types/docs";
import { Header } from "~/components/Header";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Docs | Solana Program" },
    { name: "description", content: "Client Documentation for the Solana Program" },
  ];
}

export default function Docs() {
  return (
    <>
      <Header />

      <section className="body-font">
        <div className="container mx-auto px-5 py-24">
          <div className="flex flex-col text-center w-full mb-12">
            <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">
              Client Documentation
            </h1>
            <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
              This page provides documentation for the frontend client that interacts with the Solana program.
            </p>
          </div>
          <div className="flex flex-wrap -m-4">
            <div className="p-4 md:w-1/2">
              <div className="flex rounded-lg h-full bg-gray-100 p-8 flex-col">
                <div className="flex items-center mb-3">
                  <h2 className="text-lg font-medium text-gray-900 title-font">
                    Program Integration
                  </h2>
                </div>
                <div className="flex-grow">
                  <p className="leading-relaxed text-base">
                    The frontend uses <code>@solana/wallet-adapter-react</code> for wallet connectivity and <code>@solana/web3.js</code> for blockchain interactions.
                  </p>
                  <p className="leading-relaxed text-base mt-2">
                    The <code>useProgram</code> hook provides all necessary methods to interact with the program.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 md:w-1/2">
              <div className="flex rounded-lg h-full bg-gray-100 p-8 flex-col">
                <div className="flex items-center mb-3">
                  <h2 className="text-lg font-medium text-gray-900 title-font">
                    Counter DApp
                  </h2>
                </div>
                <div className="flex-grow">
                  <p className="leading-relaxed text-base">
                    The Counter DApp allows users to initialize, increment, decrement, and reset a counter.
                  </p>
                  <p className="leading-relaxed text-base mt-2">
                    Each user has their own counter, which is stored on-chain.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}