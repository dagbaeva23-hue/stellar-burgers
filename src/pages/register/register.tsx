import { registerUser } from '@slices/userSlice';
import { RegisterUI } from '@ui-pages';
import { type SyntheticEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';
export const Register = (): React.JSX.Element => {
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const errorText = useSelector((state) => state.user.error) ?? undefined;
  const handleSubmit = (event: SyntheticEvent): void => {
    event.preventDefault();
    void dispatch(registerUser({ email, name: userName, password }))
      .unwrap()
      .then(() => navigate('/', { replace: true }));
  };
  return (
    <RegisterUI
      {...{
        errorText,
        email,
        userName,
        password,
        setEmail,
        setPassword,
        setUserName,
        handleSubmit,
      }}
    />
  );
};
