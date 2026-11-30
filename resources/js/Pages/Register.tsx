import { useForm } from '@inertiajs/react';
import { type FormEvent } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        password: '',
        password_confirmation: '',
    });

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/register');
    }

    return (
        <form onSubmit={submit}>
            <h1>新規登録</h1>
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
            <input
                type="password"
                value={data.password_confirmation}
                onChange={(e) => setData('password_confirmation', e.target.value)}
                placeholder="パスワード確認"
            />
            <button type="submit" disabled={processing}>
                登録
            </button>
        </form>
    );
}
