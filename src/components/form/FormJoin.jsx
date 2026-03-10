import React from 'react';
import {Form, Input, Button} from 'antd'
import { UserOutlined, PhoneOutlined, MailOutlined, HomeOutlined, CloseOutlined } from '@ant-design/icons';

function FormJoin({onClose}) {
    return (
        <div className='w-1/4 bg-slate-800 rounded-lg p-6 relative'>
            <CloseOutlined className='text-white text-xl cursor-pointer absolute top-3 right-3' onClick={onClose} />
            <div>
                <h1 className='text-2xl font-bold mb-4 text-white text-center'>Connect with us</h1>
                <p className='text-gray-600 mb-6'>Scale your infrastructure with IPELLIO advanced ecosytem</p>

            </div>
            <Form className='" ' requiredMark={false} layout='vertical'>
            <div className=' flex justify-between'>
            <Form.Item
                // label="Full Name"
                label={<span className='text-white'>Full Name</span>}
                name="fullName"
                rules={[{required: true, message: 'Please input your full name!'}]}
            >
                <Input prefix={<UserOutlined />} />
            </Form.Item>
            <Form.Item
                label={<span className='text-white'>Phone Number</span>}
                name="phoneNumber"
                rules={[{required: true, message: 'Please input your phone number!'}]}
            >
                <Input prefix={<PhoneOutlined />} />
            </Form.Item>
            </div>
            
            <Form.Item
                label={<span className='text-white'>Email</span>}
                name="email"
                rules={[{required: true, message: 'Please input your email!'}]}
            >
                <Input prefix={<MailOutlined />} />
            </Form.Item>
            <Form.Item
                label={<span className='text-white'>Address</span>}
                name="address"
                rules={[{required: true, message: 'Please input your address!'}]}
            >
                <Input prefix={<HomeOutlined />} />
            </Form.Item>
            
            <Form.Item>
                <Button type="primary" htmlType="submit" className='w-full bg-cyan-500 hover:bg-cyan-600 border-none'>
                    Confirm
                </Button>
            </Form.Item>
        </Form>
        </div>
        
    );
}

export default FormJoin;