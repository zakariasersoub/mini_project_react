function TeamMember(props) {
  return (
    <div className="col-md-4 col-sm-6">
      <div 
        className="card" 
        style={
          !props.website
            ? { backgroundColor: "black", color: "white"}
            : {}
        }
      >
        <div className="card-header">
          <img style={{maxWidth: "100%",border:"1px solid white"}} src={props.img} alt="img" />
        </div>
        <div className="card-body">
          <h2>{props.name}</h2>
          <h6>{props.position}</h6>
          <div>{props.phone}</div>
          <div>{props.email}</div>
          <div>{props.website}</div>
        </div>
      </div>
    </div>
  );
}

export default TeamMember ; 