import { updateUser } from '@slices/userSlice';
import { ProfileUI } from '@ui-pages';
import { type SyntheticEvent, useEffect, useState } from 'react';

import { useDispatch, useSelector } from '@services/store';
export const Profile = (): React.JSX.Element => {
  const user = useSelector((state) => state.user.user);
  const error = useSelector((state) => state.user.error);
  const dispatch = useDispatch();
  const [formValue, setFormValue] = useState({ name: '', email: '', password: '' });
  useEffect(() => {
    setFormValue({ name: user?.name ?? '', email: user?.email ?? '', password: '' });
  }, [user]);
  const isFormChanged =
    formValue.name !== user?.name ||
    formValue.email !== user?.email ||
    Boolean(formValue.password);
  const handleSubmit = (event: SyntheticEvent): void => {
    event.preventDefault();
    if (!isFormChanged) return;
    void dispatch(updateUser(formValue))
      .unwrap()
      .then(() => setFormValue((current) => ({ ...current, password: '' })));
  };
  const handleCancel = (event: SyntheticEvent): void => {
    event.preventDefault();
    setFormValue({ name: user?.name ?? '', email: user?.email ?? '', password: '' });
  };
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void =>
    setFormValue((current) => ({ ...current, [event.target.name]: event.target.value }));
  return (
    <ProfileUI
      formValue={formValue}
      isFormChanged={isFormChanged}
      handleCancel={handleCancel}
      handleSubmit={handleSubmit}
      handleInputChange={handleInputChange}
      updateUserError={error ?? undefined}
    />
  );
};
