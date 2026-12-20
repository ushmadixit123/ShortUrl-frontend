import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ComingSoon from "../components/ComingSoon";

const ProfilePage = () => (
  <ComingSoon
    icon={<PersonOutlineIcon />}
    title="Profile"
    text="You will be able to update your name and email here."
  />
);

export default ProfilePage;