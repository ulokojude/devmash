import { useSearchParams } from "next/navigation";


function ProfileEngine () {
  const url = useSearchParams();
  const tab = url.get("tab");
  const user = url.get("user");
  
  try {

  } catch(e) {
    
  }
}

export default ProfileEngine;