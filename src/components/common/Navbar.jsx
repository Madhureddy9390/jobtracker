import React from 'react';
import {Layout, Menu ,Image , Space ,Button} from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import logo from "../../assets/react.svg";

const {Header}=Layout;
//Array of objects
const items=[
    { key: "home", label: "Home", icon: <HomeOutlined /> },
    { key: "shop", label: "Shop" },
    { key: "about", label: "About" },
    { key: "contact", label: "Contact" },
  ]
function Navbar(){
    return (
        <>
            <Header style={{
            background: "#fff",
        display:"flex",
        justifyContent:'space-between',
        alignItems:'center'
    }}
            >
                <div>
                    <Image src={logo}  />
                </div>
                <Menu
  mode="horizontal"
  items={items}
  style={{ flex: 1, justifyContent: "center" }}
/>

                
      <Space>

        <Button>Register</Button>
        <Button type="primary">Login</Button>
        
      </Space>
            </Header>
        </>
    )
}
export default Navbar;