import {Button} from "antd";
import {Bell} from "lucide-react";
import {useNavigate} from "react-router-dom";
export function PlannerNotifications(){const navigate=useNavigate();return <Button icon={<Bell size={19}/>} onClick={()=>navigate("/notifications")}>Notifications</Button>;}
