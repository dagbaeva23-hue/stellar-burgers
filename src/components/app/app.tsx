import { AppHeader, IngredientDetails, Modal, OrderInfo } from '@components';
import {
  ConstructorPage,
  Feed,
  ForgotPassword,
  Login,
  NotFound404,
  Profile,
  ProfileOrders,
  Register,
  ResetPassword,
} from '@pages';
import { fetchIngredients } from '@slices/ingredientsSlice';
import { getUser } from '@slices/userSlice';
import { Preloader } from '@ui';
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';

import '../../index.css';

import styles from './app.module.css';

type TLocationState = { background?: ReturnType<typeof useLocation> };
const ProtectedRoute = ({
  children,
}: {
  children: React.JSX.Element;
}): React.JSX.Element => {
  const { user, isAuthChecked } = useSelector((state) => state.user);
  const location = useLocation();
  if (!isAuthChecked) return <Preloader />;
  return user ? children : <Navigate to="/login" replace state={{ from: location }} />;
};
const GuestRoute = ({
  children,
}: {
  children: React.JSX.Element;
}): React.JSX.Element => {
  const { user, isAuthChecked } = useSelector((state) => state.user);
  const location = useLocation();
  if (!isAuthChecked) return <Preloader />;
  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/';
  return user ? <Navigate to={from} replace /> : children;
};
const ModalRoute = ({
  title,
  children,
}: {
  title: string;
  children: React.JSX.Element;
}): React.JSX.Element => {
  const navigate = useNavigate();
  return (
    <Modal
      title={title}
      onClose={() => {
        void navigate(-1);
      }}
    >
      {children}
    </Modal>
  );
};

const App = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { items, isLoading, error } = useSelector((state) => state.ingredients);
  const location = useLocation();
  const background = (location.state as TLocationState | null)?.background;
  useEffect(() => {
    void dispatch(fetchIngredients());
  }, [dispatch]);
  useEffect(() => {
    void dispatch(getUser());
  }, [dispatch]);
  if (isLoading) return <Preloader />;
  if (error)
    return (
      <p className={`${styles.message} text text_type_main-medium`}>
        Не удалось загрузить ингредиенты: {error}
      </p>
    );
  if (!items.length)
    return (
      <p className={`${styles.message} text text_type_main-medium`}>Нет ингредиентов</p>
    );
  return (
    <div className={styles.app}>
      <AppHeader />
      <Routes location={background ?? location}>
        <Route path="/" element={<ConstructorPage />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/ingredients/:id" element={<IngredientDetails />} />
        <Route path="/feed/:number" element={<OrderInfo />} />
        <Route
          path="/profile/orders/:number"
          element={
            <ProtectedRoute>
              <OrderInfo />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/orders"
          element={
            <ProtectedRoute>
              <ProfileOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <GuestRoute>
              <ForgotPassword />
            </GuestRoute>
          }
        />
        <Route
          path="/reset-password"
          element={
            <GuestRoute>
              <ResetPassword />
            </GuestRoute>
          }
        />
        <Route path="*" element={<NotFound404 />} />
      </Routes>
      {background && (
        <Routes>
          <Route
            path="/ingredients/:id"
            element={
              <ModalRoute title="Детали ингредиента">
                <IngredientDetails />
              </ModalRoute>
            }
          />
          <Route
            path="/feed/:number"
            element={
              <ModalRoute title="Детали заказа">
                <OrderInfo />
              </ModalRoute>
            }
          />
          <Route
            path="/profile/orders/:number"
            element={
              <ProtectedRoute>
                <ModalRoute title="Детали заказа">
                  <OrderInfo />
                </ModalRoute>
              </ProtectedRoute>
            }
          />
        </Routes>
      )}
    </div>
  );
};
export default App;
