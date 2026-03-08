import profile from "../assets/marry-doe.png";

export default function Account() {

  return (

    <div className="container">

      <h2>Account Settings</h2>

      <div className="profile">
        <img
          src={profile}
          alt="profile"
        />

        <div>
          <h3>Marry Doe</h3>
          <p>Marry@gmail.com</p>
        </div>
        
      </div>

      <p className="bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt.
      </p>

    </div>

  );

}