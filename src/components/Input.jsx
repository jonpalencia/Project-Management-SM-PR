export default function Input({ isTextArea, label, type, ...props }) {
  const inputStyleClass = `w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600`;
  return (
    <p className="flex flex-col my-4 gap-4">
      <label className="text-sm font-bold uppercase text-stone-500">
        {label}
      </label>
      {isTextArea ? (
        <textarea className={inputStyleClass} {...props} />
      ) : (
        <input className={inputStyleClass} {...props} />
      )}
    </p>
  );
}
