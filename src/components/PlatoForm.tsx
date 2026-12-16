import { useForm } from 'react-hook-form';
import { joiResolver } from '@hookform/resolvers/joi';
import type { Categoria, Dia, PlatoFormData } from '../types/plato';
import { platoSchema } from '../validations/plato.schema';

const OPCIONES_DIAS: { valor: Dia; texto: string }[] = [
  { valor: 'lun', texto: 'Lun' },
  { valor: 'mar', texto: 'Mar' },
  { valor: 'mie', texto: 'Mié' },
  { valor: 'jue', texto: 'Jue' },
  { valor: 'vie', texto: 'Vie' },
  { valor: 'sab', texto: 'Sáb' },
  { valor: 'dom', texto: 'Dom' },
];

const VALORES_VACIOS: PlatoFormData = {
  nombre: '',
  descripcion: '',
  precio: 0,
  categoria: '',
  imagenUrl: '',
  disponible: true,
  destacado: false,
  dias: OPCIONES_DIAS.map((dia) => dia.valor),
};

interface PlatoFormProps {
  categorias: Categoria[];
  valoresIniciales?: PlatoFormData;
  textoBoton: string;
  onGuardar: (datos: PlatoFormData) => Promise<void>;
  onCancelar: () => void;
}

const claseInput =
  'mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 focus:border-amber-600 focus:outline-none';
const claseError = 'mt-1 text-sm text-red-700';

function PlatoForm({ categorias, valoresIniciales, textoBoton, onGuardar, onCancelar }: PlatoFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PlatoFormData>({
    resolver: joiResolver(platoSchema),
    defaultValues: valoresIniciales ?? VALORES_VACIOS,
  });

  return (
    <form
      onSubmit={handleSubmit(onGuardar)}
      noValidate
      className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label htmlFor="nombre" className="block text-sm font-medium">
          Nombre
        </label>
        <input id="nombre" type="text" {...register('nombre')} className={claseInput} />
        {errors.nombre && <p className={claseError}>{errors.nombre.message}</p>}
      </div>

      <div>
        <label htmlFor="descripcion" className="block text-sm font-medium">
          Descripción
        </label>
        <textarea id="descripcion" rows={2} {...register('descripcion')} className={claseInput} />
        {errors.descripcion && <p className={claseError}>{errors.descripcion.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="precio" className="block text-sm font-medium">
            Precio (en pesos)
          </label>
          <input
            id="precio"
            type="number"
            min={0}
            step={1}
            {...register('precio', { valueAsNumber: true })}
            className={claseInput}
          />
          {errors.precio && <p className={claseError}>{errors.precio.message}</p>}
        </div>

        <div>
          <label htmlFor="categoria" className="block text-sm font-medium">
            Categoría
          </label>
          <select id="categoria" {...register('categoria')} className={claseInput}>
            <option value="">Elegí una categoría</option>
            {categorias.map((categoria) => (
              <option key={categoria._id} value={categoria._id}>
                {categoria.nombre}
              </option>
            ))}
          </select>
          {errors.categoria && <p className={claseError}>{errors.categoria.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="imagenUrl" className="block text-sm font-medium">
          URL de la imagen (opcional)
        </label>
        <input
          id="imagenUrl"
          type="url"
          placeholder="https://..."
          {...register('imagenUrl')}
          className={claseInput}
        />
        {errors.imagenUrl && <p className={claseError}>{errors.imagenUrl.message}</p>}
      </div>

      <fieldset>
        <legend className="text-sm font-medium">Días en que se ofrece</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {OPCIONES_DIAS.map((dia) => (
            <label key={dia.valor} className="flex items-center gap-1.5 text-sm">
              <input type="checkbox" value={dia.valor} {...register('dias')} />
              {dia.texto}
            </label>
          ))}
        </div>
        {errors.dias && <p className={claseError}>{errors.dias.message}</p>}
      </fieldset>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...register('disponible')} />
          Disponible (si no, se muestra como agotado)
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...register('destacado')} />
          Destacado
        </label>
      </div>

      <div className="flex justify-end gap-3 border-t border-stone-100 pt-4">
        <button
          type="button"
          onClick={onCancelar}
          disabled={isSubmitting}
          className="rounded-md border border-stone-300 px-4 py-2 font-medium hover:bg-stone-100 disabled:opacity-60"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-amber-700 px-4 py-2 font-medium text-white hover:bg-amber-800 disabled:opacity-60"
        >
          {isSubmitting ? 'Guardando…' : textoBoton}
        </button>
      </div>
    </form>
  );
}

export default PlatoForm;