function InputGroup({ id, label, type = "number", step = "any", placeholder }) {
  return ( 
    <div>
      <label
        className="block text-gray-700 text-sm font-bold mb-2"
        htmlFor={id}
      >
        {label}
      </label>
      <input
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        id={id}
        type={type}
        placeholder={placeholder}
        step={step}
      />
    </div>
  );
}

export default InputGroup;
