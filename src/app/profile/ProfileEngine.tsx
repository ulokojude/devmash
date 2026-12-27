

// import { GitHubProfile } from "../types";
// import { useSearchParams } from "next/navigation";
// import { Repo } from "../types";
// import { url_params } from "../types"
import { ProjectsPage }  from "./Repos";

// function ProfileEngine () {
//   const url = useSearchParams();
//   const tab = url.get("tab");
//   const user = url.get("username");
// }

// function Follow ({tab, user} : Repo) {
//   // accepting two parameters
//   // first follow or, following
//   // second username
//   if (tab == "follow")return ("");
//   if (tab == "repo") return (<RepoLoop ={user} />);
// }

function ReposPage() {
  return (
    <RepoLoop 

    />
  );
}
export default ReposPage

// export default ProfileEngine;