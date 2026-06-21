import Input from './Input';

export default function NewProject() {
  return (
    <>
      <menu>
        <li>
          <button>Cancel</button>
        </li>
        <li>
          <button>Save</button>
        </li>
      </menu>
      <div>
        <Input />
      </div>
    </>
  );
}
