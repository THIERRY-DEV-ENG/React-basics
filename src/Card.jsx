import profilePic from './assets/b.jpg';

function Card(){
    
    return(
        <div className="card">
        <h2>Lopers developers</h2>
        <img src={profilePic} alt="Profile picture"> </img>
        <p>I'am junior web developer</p>
       </div> 
        
    );
}

export default Card;