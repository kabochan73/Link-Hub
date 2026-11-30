import { useForm } from '@inertiajs/react';
import { type FormEvent } from 'react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        password: '',
    });

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/login');
    }

    return (
        <form onSubmit={submit}>
            <h1>ログイン</h1>
            <input
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
                placeholder="名前"
            />
            {errors.name && <p>{errors.name}</p>}
            <input
                type="password"
                value={data.password}
                onChange={(e) => setData('password', e.target.value)}
                placeholder="パスワード"
            />
            {errors.password && <p>{errors.password}</p>}
            <button type="submit" disabled={processing}>
                ログイン
            </button>
        </form>
    );
}
