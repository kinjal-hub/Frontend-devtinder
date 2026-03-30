import { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [about, setAbout] = useState(user.about || "");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const [showToast, setShowToast] = useState(false);

  const saveProfile = async () => {
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, photoUrl, age, gender, about },
        { withCredentials: true }
      );
      dispatch(addUser(res?.data?.data));
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      setError(err.response?.data || "An error occurred");
    }
  };

  return (
    <>
      {/* Container: Stacked on mobile/tablet (flex-col), Side-by-side on Desktop (lg:flex-row) */}
      <div className="flex flex-col lg:flex-row justify-center items-center lg:items-start gap-8 my-10 px-4">
        
        {/* Form Section */}
        <div className="card bg-base-300 w-full max-w-sm shadow-xl">
          <div className="card-body p-6">
            <h2 className="card-title justify-center mb-4">Edit Profile</h2>
            
            <div className="space-y-2">
              <label className="form-control w-full">
                <span className="label-text mb-1">First Name:</span>
                <input type="text" value={firstName} className="input input-bordered w-full" onChange={(e) => setFirstName(e.target.value)} />
              </label>

              <label className="form-control w-full">
                <span className="label-text mb-1">Last Name:</span>
                <input type="text" value={lastName} className="input input-bordered w-full" onChange={(e) => setLastName(e.target.value)} />
              </label>

              <label className="form-control w-full">
                <span className="label-text mb-1">Photo URL:</span>
                <input type="text" value={photoUrl} className="input input-bordered w-full" onChange={(e) => setPhotoUrl(e.target.value)} />
              </label>

              <div className="flex gap-4">
                <label className="form-control w-1/2">
                  <span className="label-text mb-1">Age:</span>
                  <input type="text" value={age} className="input input-bordered w-full" onChange={(e) => setAge(e.target.value)} />
                </label>
                <label className="form-control w-1/2">
                  <span className="label-text mb-1">Gender:</span>
                  <input type="text" value={gender} className="input input-bordered w-full" onChange={(e) => setGender(e.target.value)} />
                </label>
              </div>

              <label className="form-control w-full">
                <span className="label-text mb-1">About:</span>
                <textarea value={about} className="textarea textarea-bordered w-full" onChange={(e) => setAbout(e.target.value)} />
              </label>
            </div>

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            <div className="card-actions justify-center mt-6">
              <button className="btn btn-primary w-full" onClick={saveProfile}>
                Save Profile
              </button>
            </div>
          </div>
        </div>

        {/* Preview Section: Hidden on very small screens or displayed below form */}
        <div className="w-full max-w-sm flex justify-center">
            <UserCard user={{ firstName, lastName, photoUrl, age, gender, about }} />
        </div>
      </div>

      {showToast && (
        <div className="toast toast-top toast-center z-50">
          <div className="alert alert-success">
            <span>Profile saved successfully.</span>
          </div>
        </div>
      )}
    </>
  );
};

export default EditProfile;
