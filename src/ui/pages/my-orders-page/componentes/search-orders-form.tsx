import { BaseInput } from '@/ui/components/form/input';
import { Separator } from '@/ui/pages/my-orders-page/componentes/separator';
import { Button } from '@/ui/components/ui/button';
import type { SubmitHandler, UseFormReturn } from 'react-hook-form';
import type { OrderIdSchema, PhoneSchema } from '..';
import { mask } from '@/ui/lib/mask';

interface Props {
  phoneForm: UseFormReturn<PhoneSchema>;
  orderIdForm: UseFormReturn<OrderIdSchema>;
  isAuthenticated: boolean;
  onSubmitPhone: SubmitHandler<PhoneSchema>;
  onSubmitOrderId: SubmitHandler<OrderIdSchema>;
  onSubmitUserId: () => void;
}

export const SearchOrdersForm = ({
  phoneForm,
  orderIdForm,
  isAuthenticated,
  onSubmitPhone,
  onSubmitOrderId,
  onSubmitUserId,
}: Props) => {
  return (
    <div className="mt-20 flex min-h-[calc(100vh-80px)] w-full flex-col items-center bg-slate-100">
      <div className="flex h-32 w-full justify-center bg-amber-500">
        <h2 className="mt-4 text-3xl font-bold text-white">Meus Pedidos</h2>
      </div>
      <div className="-mt-10 flex w-120 flex-col items-center rounded-xl bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-600">
          Faça login para ver seus pedidos
        </p>
        <Button
          onClick={onSubmitUserId}
          className="mt-2 h-11 w-full bg-amber-500 hover:bg-amber-600"
        >
          {isAuthenticated ? 'Consultar' : 'Faça login'}
        </Button>

        <Separator />

        <form
          onSubmit={phoneForm.handleSubmit(onSubmitPhone)}
          className="mt-4 flex w-full flex-col items-center"
        >
          <p className="text-sm text-gray-600">Veja os pedidos pelo número</p>
          <BaseInput
            {...phoneForm.register('phone')}
            placeholder="(84) 99999-9999"
            containerClassName="w-full mt-4"
            className="border-gray-200 focus-visible:border-amber-500 focus-visible:ring-2 focus-visible:ring-amber-500/50"
            onChange={(e) =>
              phoneForm.setValue('phone', mask.phoneMask(e.target.value), {
                shouldValidate: true,
              })
            }
            error={phoneForm.formState.errors?.phone?.message}
          />
          <Button
            type="submit"
            className="mt-4 h-11 w-full bg-amber-500 hover:bg-amber-600"
          >
            Consultar
          </Button>
        </form>

        <Separator />

        <form
          onSubmit={orderIdForm.handleSubmit(onSubmitOrderId)}
          className="mt-4 flex w-full flex-col items-center"
        >
          <p className="text-sm text-gray-600">Consulte um pedido</p>
          <BaseInput
            {...orderIdForm.register('orderId')}
            placeholder="adfianf9a9a-afanaifa="
            containerClassName="w-full mt-4"
            className="border-gray-200 focus-visible:border-amber-500 focus-visible:ring-2 focus-visible:ring-amber-500/50"
            error={orderIdForm.formState.errors?.orderId?.message}
          />
          <Button
            type="submit"
            variant="outline"
            className="mt-4 h-11 w-full border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white"
          >
            Consultar
          </Button>
        </form>
      </div>
    </div>
  );
};
