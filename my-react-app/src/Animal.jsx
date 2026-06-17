function Hello()
{
    return(
        <p style={{textAlign:"left"}}>hello</p>
    );
}
function Galaxy(props)
{
    return(
        <>
        < div style={{
            textAlign:"left"
        }}>
            <h4>Name:{props.name}</h4>
            <h4>Process:{props.process}</h4>
        </div>
        </>
    );
}
function Star()
{
    return(
        <Galaxy name="sun"
        process="Nuclear Fission and Fusion"></Galaxy>
    );

}
function animal(){
   return(
      <>
      <h1 style={{color:"powderblue"}}>Bunny</h1>
      <div style={{display:"flex",gap:"20px",color:"peachpuff",borderBlockStartColor:"ButtonFace"}}>
        <p
        style={{textAlign:"justify"}}    
            >Rabbits, or bunnies, are small mammals in the family Leporidae (which also includes the hares),
             which is in the order Lagomorpha (which also includes pikas). They are familiar throughout the world as a small herbivore, a prey animal, a domesticated form of livestock, and a pet, having a widespread effect on ecologies and cultures.
              The most widespread rabbit genera are Oryctolagus and Sylvilagus. The former, Oryctolagus, includes the European rabbit, Oryctolagus cuniculus, which is the ancestor of the hundreds of breeds of domestic rabbit and has been introduced on every continent except Antarctica. 
              The latter, Sylvilagus, includes over 13 wild rabbit species, among them the cottontails and tapetis. Wild rabbits not included in Oryctolagus and Sylvilagus include several species of limited distribution, including the pygmy rabbit, volcano rabbit, and Sumatran striped rabbit. </p>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_-DKA3_xnXRPxKn3vx7NFUukPVK-FxtBs7A&s" alt="Rabbit Image" />
      </div>
    
      <Hello>
      </Hello>
      <Star></Star>
      
      </>
   );

   
}
export default animal;