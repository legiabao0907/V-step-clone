import LoginForm from '../feature/auth/LoginForm';

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-orange-50/30 flex items-center justify-center p-4">
      <LoginForm
        onClose={() => window.history.back()}
        onLoginSuccess={() => {
          window.location.href = '/';
        }}
      />
    </div>
  );
};

export default LoginPage;
