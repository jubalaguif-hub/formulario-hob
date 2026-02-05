import React, { useState } from 'react';

export default function App() {
  const [view, setView] = useState('login');
  const [userType, setUserType] = useState('');

  const s = {
    bg: { backgroundColor: '#f0f2f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif' },
    card: { backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)', width: '350px', textAlign: 'center' },
    btn: (color) => ({ width: '100%', padding: '12px', margin: '8px 0', border: 'none', borderRadius: '8px', backgroundColor: color, color: 'white', fontWeight: 'bold', cursor: 'pointer' }),
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '20px' },
    box: (color) => ({ backgroundColor: color, color: 'white', padding: '15px', borderRadius: '10px', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' })
  };

  if (view === 'login') {
    return (
      <div style={s.bg}>
        <div style={s.card}>
          <h2 style={{color: '#1e293b'}}>Acesso ao Sistema</h2>
          <button style={s.btn('#3b82f6')} onClick={() => { setUserType('Operador'); setView('menu'); }}>Entrar como Operador</button>
          <button style={s.btn('#475569')} onClick={() => { setUserType('Administrador'); setView('menu'); }}>Entrar como Administrador</button>
        </div>
      </div>
    );
  }

  if (view === 'menu') {
    return (
      <div style={s.bg}>
        <div style={s.card}>
          <div style={{display:'flex', justifyContent:'space-between', fontSize:'12px', color:'#666', marginBottom:'10px'}}>
            <span>Perfil: <b>{userType}</b></span>
            <span onClick={() => setView('login')} style={{cursor:'pointer', color:'red'}}>Sair</span>
          </div>
          <h3 style={{color: '#1e293b'}}>Registro de Ocorrencias</h3>
          <div style={s.grid}>
            <button style={s.box('#60a5fa')} onClick={() => setView('form_medico')}>Medico</button>
            <button style={s.box('#f87171')} onClick={() => alert('Faltas')}>Faltas</button>
            <button style={s.box('#34d399')} onClick={() => alert('Extras')}>Extras</button>
            <button style={s.box('#a78bfa')} onClick={() => alert('Inversao')}>Inversao</button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'form_medico') {
    return (
      <div style={s.bg}>
        <div style={s.card}>
          <h3 style={{marginBottom: '20px'}}>Licenca Medica</h3>
          <input type="text" placeholder="Nome do Funcionario" style={{width: '90%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc'}} />
          <input type="date" style={{width: '90%', padding: '10px', marginBottom: '20px', borderRadius: '5px', border: '1px solid #ccc'}} />
          <button style={s.btn('#3b82f6')} onClick={() => { alert('Salvo com sucesso!'); setView('menu'); }}>Salvar Registro</button>
          <button style={s.btn('#999')} onClick={() => setView('menu')}>Cancelar</button>
        </div>
      </div>
    );
  }
}