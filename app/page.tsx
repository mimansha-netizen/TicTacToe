'use client'
import { WalletButton } from "@vechain/dapp-kit-react";
import React, { useState } from "react";

const EscrowServiceApp: React.FC = () => {
  const [sellerAddress, setSellerAddress] = useState("");
  const [arbiterAddress, setArbiterAddress] = useState("");
  const [description, setDescription] = useState("");
  const [escrowId, setEscrowId] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center">
          Escrow Service DApp
        </h1>
        <WalletButton />
        {/* Create Escrow */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Create Escrow</h2>
          <input
            type="text"
            placeholder="Seller Address"
            value={sellerAddress}
            onChange={(e) => setSellerAddress(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <input
            type="text"
            placeholder="Arbiter Address"
            value={arbiterAddress}
            onChange={(e) => setArbiterAddress(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <input
            type="text"
            placeholder="Escrow Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <input
            type="number"
            placeholder="Deposit Amount (ETH)"
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
            Create Escrow
          </button>
        </div>

        {/* Release Payment */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Release Payment</h2>
          <input
            type="number"
            placeholder="Escrow ID"
            value={escrowId}
            onChange={(e) => setEscrowId(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600">
            Release Payment
          </button>
        </div>

        {/* Refund Payment */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Refund Payment</h2>
          <input
            type="number"
            placeholder="Escrow ID"
            value={escrowId}
            onChange={(e) => setEscrowId(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600">
            Refund Payment
          </button>
        </div>

        {/* Raise Dispute */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Raise Dispute</h2>
          <input
            type="number"
            placeholder="Escrow ID"
            value={escrowId}
            onChange={(e) => setEscrowId(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600">
            Raise Dispute
          </button>
        </div>

        {/* Get Escrow Details */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Get Escrow Details</h2>
          <input
            type="number"
            placeholder="Escrow ID"
            value={escrowId}
            onChange={(e) => setEscrowId(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600">
            Get Escrow Details
          </button>
        </div>

        {/* Get Escrow State */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Get Escrow State</h2>
          <input
            type="number"
            placeholder="Escrow ID"
            value={escrowId}
            onChange={(e) => setEscrowId(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600">
            Get Escrow State
          </button>
        </div>
      </div>
    </div>
  );
};

export default EscrowServiceApp;
