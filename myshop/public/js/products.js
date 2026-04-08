const apiBase = '/api/products';

const $ = id => document.getElementById(id);
const tbody = document.querySelector('#products-table tbody');
const messages = document.getElementById('messages');

function showMessage(text, type = 'success'){
  messages.innerHTML = `<div class="alert alert-${type} alert-dismissible">${text}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
}

async function fetchProducts(){
  try {
    const res = await fetch(apiBase, { headers: { 'Accept': 'application/json' } });
    if(!res.ok){
      const text = await res.text().catch(()=>null);
      console.error('Failed to load products', res.status, text);
      showMessage(text || 'Failed to load products','danger');
      return;
    }
    const list = await res.json();
    renderList(list);
  } catch(err){
    console.error('fetchProducts error', err);
    showMessage('Network error while loading products','danger');
  }
}

function renderList(list){
  tbody.innerHTML = '';
  list.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${escapeHtml(p.name)}</td>
      <td>${parseFloat(p.price).toFixed(2)}</td>
      <td>${p.stock}</td>
      <td>${escapeHtml(p.category||'')}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary btn-edit" data-id="${p.id}">Edit</button>
        <button class="btn btn-sm btn-outline-danger btn-delete" data-id="${p.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function escapeHtml(s){ return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

document.addEventListener('click', async (e) => {
  if(e.target.matches('.btn-delete')){
    const id = e.target.dataset.id;
    if(!confirm('Delete product #'+id+'?')) return;
    try{
      const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE', headers: { 'Accept':'application/json' } });
      if(res.status === 204){ showMessage('Deleted.'); fetchProducts(); }
      else {
        const txt = await res.text().catch(()=>null);
        showMessage(txt || 'Delete failed','danger');
      }
    }catch(err){ console.error(err); showMessage('Network error during delete','danger'); }
  }

  if(e.target.matches('.btn-edit')){
    const id = e.target.dataset.id;
    const res = await fetch(`${apiBase}/${id}`);
    if(!res.ok){ showMessage('Failed to load product','danger'); return; }
    const p = await res.json();
    $('product-id').value = p.id;
    $('name').value = p.name;
    $('price').value = p.price;
    $('stock').value = p.stock;
    $('category').value = p.category || '';
    window.scrollTo({top:0,behavior:'smooth'});
  }
});

document.getElementById('product-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = $('product-id').value;
  const submitBtn = document.getElementById('submit-btn');
  submitBtn.disabled = true;
  const payload = {
    name: $('name').value.trim(),
    price: $('price').value,
    stock: $('stock').value,
    category: $('category').value.trim(),
  };

  // client-side validation
  if(!payload.name){ showMessage('Name is required','danger'); return; }
  if(isNaN(payload.price) || payload.price === ''){ showMessage('Price is required','danger'); return; }
  if(isNaN(payload.stock) || payload.stock === ''){ showMessage('Stock is required','danger'); return; }

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${apiBase}/${id}` : apiBase;
  try {
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type':'application/json',
        'Accept':'application/json'
      },
      body: JSON.stringify(payload)
    });

    if(res.ok){
      await res.json().catch(()=>null);
      showMessage(id ? 'Updated successfully' : 'Added successfully');
      resetForm();
      fetchProducts();
    } else {
      // try parse JSON error, otherwise show text
      let msg = 'Error';
      try{
        const err = await res.json();
        msg = err.errors ? Object.values(err.errors).flat().join(', ') : (err.message||JSON.stringify(err));
      }catch(_){
        msg = await res.text().catch(()=>res.statusText||'Error');
      }
      showMessage(msg,'danger');
    }
  } catch (err) {
    console.error('submit error', err);
    showMessage('Network error: '+(err.message||err),'danger');
  } finally {
    submitBtn.disabled = false;
  }
});

document.getElementById('reset-btn').addEventListener('click', resetForm);
function resetForm(){
  $('product-id').value = '';
  ['name','price','stock','category'].forEach(id=>$(id).value='');
}

// initial load
fetchProducts();
