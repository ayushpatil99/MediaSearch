import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import { clearCollection } from "../redux/slice/CollectionSlice";

function CollectionPage() {
  const items = useSelector((store) => store.collection.items);
  const dispatch = useDispatch();

  return (
    <>
      <div className="text-center">
        <h1 className="text-5xl font-bold my-10 bg-pink-500">
          Collections
        </h1>
      </div>

      <div className="flex flex-wrap justify-center gap-7">
        {items.length === 0 ? (
          <p className="text-xl text-gray-500">
            No items in collection
          </p>
        ) : (
          items.map((item) => (
            <CollectionCard key={item.id} item={item} />
          ))
        )}
      </div>

      {items.length > 1 && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => dispatch(clearCollection())}
            className="bg-red-600 text-white px-4 py-2 rounded-xl text-lg font-bold"
          >
            Clear Collection
          </button>
        </div>
      )}
    </>
  );
}

export default CollectionPage;
