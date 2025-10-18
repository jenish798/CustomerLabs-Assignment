
export default function SegmentDropdown({
    allSchemas,
    value,
    selectedSegment,
    onChange,
}){
    return(
        <select value={value}
        onChange={(e)=> onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2"
>
    {allSchemas.filter((s)=> !selectedSegment.includes(s.value) || s.value === value)
    .map((schema)=>(
        <option key={schema.value} value={schema.value}>
            {schema.label}</option>
    ))}
</select>    
);
}