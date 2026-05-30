import TeamMember from "./TeamMember";

const info = [
  { id: 5,  img: "/images/01.webp",  name: "Whalter White",  position: "Bryan Cranston",      phone: "+49 12345678",  email: "walter@b-bad.com"                             },
  { id: 1,  img: "/images/02.webp",  name: "Jess Pinkman",   position: "Aaron Paul",          phone: "+49 12345678",  email: "jesse@b-bad.com",  website: "walterwhite.com" },
  { id: 2,  img: "/images/03.webp",  name: "Gus Fring",      position: "Giancarlo Esposito",  phone: "+49 12345678",  email: "gus@b-bad.com",    website: "walterwhite.com" },
  { id: 3,  img: "/images/04.webp",  name: "Saul Goodman",   position: "Bob Odenkirk",        phone: "+49 12345678",  email: "saul@b-bad.com"                               },
  { id: 4,  img: "/images/05.webp",  name: "hank Schrader",  position: "Dean Norris",         phone: "+49 12345678",  email: "hank@b-bad.com",   website: "walterwhite.com" },
  { id: 6,  img: "/images/06.webp",  name: "Lalo Salamanca", position: "Giancarlo Esposito",  phone: "+49 12345678",  email: "lalo@b-bad.com"                               },
];

const members = info.map(member => <TeamMember 
    key={member.id}
    img={member.img}
    name={member.position}
    phone={member.phone}
    email={member.email}
    website={member.website}
  />);

function Team() {
  return (
    <div className="row g-4">
      {members}
    </div>
  );
}

export default Team;
