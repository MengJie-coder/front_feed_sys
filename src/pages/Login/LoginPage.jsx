import './LoginPage.css';

export function LoginPage() {
  return (
    <main className="simple-page">
      <section className="login-panel" aria-labelledby="login-title">
        <h1 id="login-title">登录</h1>
        <form className="login-form">
          <label>
            手机号
            <input type="tel" name="phone" placeholder="请输入手机号" autoComplete="tel" />
          </label>
          <label>
            验证码
            <input type="text" name="code" placeholder="请输入验证码" autoComplete="one-time-code" />
          </label>
          <button type="submit">进入</button>
        </form>
      </section>
    </main>
  );
}
