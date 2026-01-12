import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase"; // make sure you export your Firestore instance as db
import { useNavigate } from "react-router-dom";

function Profile() {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const user = auth.currentUser;
      if (!user) {
        // if not logged in, redirect to home/login
        navigate("/");
        return;
      }

      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUserData(docSnap.data());
        } else {
          console.log("No user data found!");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [navigate]);

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading profile...</p>
      </div>
    );
  }

  // Convert Firestore timestamp to readable string
  const createdAt = userData.createdAt
    ? userData.createdAt.toDate().toLocaleString()
    : "N/A";

  return (
    <div className="min-h-screen p-10 bg-gray-100 flex justify-center">
      <div className="bg-white shadow rounded p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">User Profile</h2>

        <p><strong>Email:</strong> {userData.email}</p>
        <p><strong>Role:</strong> {userData.role || "user"}</p>
        <p><strong>Points:</strong> {userData.points || 0}</p>
        <p><strong>Joined:</strong> {createdAt}</p>
      </div>
    </div>
  );
}

export default Profile;
