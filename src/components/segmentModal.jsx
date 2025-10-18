import { useState } from "react";
import SegmentDropdown from "./segmentDropdown";

export default function SegmentModal({onClose, onSuccess}){
    const allSchemas = [
    { label: "First Name", value: "first_name" },
    { label: "Last Name", value: "last_name" },
    { label: "Gender", value: "gender" },
    { label: "Age", value: "age" },
    { label: "Account Name", value: "account_name" },
    { label: "City", value: "city" },
    { label: "State", value: "state" },
    ]

const [segmentName, setSegmentName] = useState("");
const [selectedSegment, setSelectedSegment] = useState([]);
const [currentSegment, setCurrentSegment] = useState("");
const [loading, setLoading] = useState(false);

const availableSchemas = allSchemas.filter((s)=> !selectedSegment.includes(s.value));

const handleAddSegement = () =>{
    if(currentSegment && !selectedSegment.includes(currentSegment)){
        setSelectedSegment([...selectedSegment, currentSegment]);
        setCurrentSegment("")
    }
};

const handleSave = async () =>{
    if(!segmentName || selectedSegment.length === 0){
        alert("please enter a segment name and select at least one segment")
        return;
    }

const data = {
    segment_name:segmentName,
    schema: selectedSegment.map((value)=> ({[value]: value})),
};

try{
    setLoading(true);
    const webhookUrl = "https://webhook.site/e4fd984e-8093-4d92-85a2-09e0ab574710";
    const res = await fetch(webhookUrl, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data),
    });

    if(res.ok){
        onSuccess();
    }else{
        alert("failed to send data.")
    }
}catch(e){
    console.error("Error sending data:", e);
}finally{
    setLoading(false);
}
};

 return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-gray-200 w-96 rounded-lg p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Enter the Name of the Segment</h2>

        <input
          type="text"
          placeholder="Enter segment name"
          value={segmentName}
          onChange={(e) => setSegmentName(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4"
        />

        <label className="block font-medium mb-2">
          To save your segment, you need to add the schemas to build the query
        </label>
        <select
          value={currentSegment}
          onChange={(e) => setCurrentSegment(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3"
        >
          <option value="">Select a schema</option>
          {availableSchemas.map((schema) => (
            <option key={schema.value} value={schema.value}>
              {schema.label}
            </option>
          ))}
        </select>

        <p
          className="text-teal-500 font-bold cursor-pointer underline mb-4"
          onClick={handleAddSegement}
        >
          + Add new schema
        </p>

        {selectedSegment.length > 0 && (
        <div className="bg-blue-100 p-3 rounded-md mb-4">
          {selectedSegment.map((value, i) => (
            <div key={i} className="flex items-center gap-2 mb-2">
      <SegmentDropdown
        allSchemas={allSchemas}
        value={value}
        selectedSegment={selectedSegment}
        onChange={(newValue) => {
          const updated = [...selectedSegment];
          updated[i] = newValue;
          setSelectedSegment(updated);
        }}
      />
      <button
        onClick={() => {
          const updated = selectedSegment.filter((_, idx) => idx !== i);
          setSelectedSegment(updated);
        }}
        className="px-2 py-1 bg-teal-50 font-bold text-gray-800 rounded-md hover:bg-teal-100"
        title="Remove this schema"
      >
        –
      </button>
    </div>
          ))}
        </div>
        )}

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-red-600 rounded-md bg-white hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className={`px-4 py-2 rounded-md text-white ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-emerald-500 hover:bg-emerald-600"
            }`}
          >
            {loading ? "Saving..." : "Save Segment"}
          </button>
        </div>
      </div>
    </div>
  );

}