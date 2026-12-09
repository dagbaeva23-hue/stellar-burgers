import { loginUser } from '@slices/userSlice';
import { LoginUI } from '@ui-pages';
import { type SyntheticEvent, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';
export const Login = (): React.JSX.Element => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const errorText = useSelector((state) => state.user.error) ?? undefined;
  const handleSubmit = (event: SyntheticEvent): void => {
    event.preventDefault();
    void dispatch(loginUser({ email, password }))
      .unwrap()
      .then(() =>
        navigate(
          (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ??
            '/',
          { replace: true }
        )
      );
  };
  return (
    <LoginUI {...{ errorText, email, setEmail, password, setPassword, handleSubmit }} />
  );
};
