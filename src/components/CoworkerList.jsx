import Coworker from "./Coworker";

export default function CoworkerList({ members }) {
  return (
    <div>
      {members.map((person) => (
        <Coworker key={person.email} person={person} />
      ))}
    </div>
  );
}
