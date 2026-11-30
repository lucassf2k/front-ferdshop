import { useAuth } from '@/hooks/auth/use-auth';
import z from 'zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SearchOrdersForm } from './componentes/search-orders-form';
import { useNavigate } from 'react-router';
import { MyOrders } from './componentes/my-orders';
import { useSearchOrdersQuery } from '@/hooks/queries/use-search-orders-query';
import { useEffect, useState } from 'react';
import type { SearchOrdersInput } from '@/domain/use-case/search-orders';
import { toast } from 'sonner';

export const phoneSchema = z.object({
  phone: z.string().min(14, 'Telefone é obrigatório'),
});
export const orderIdSchema = z.object({
  orderId: z.string().min(1, 'Id do pedido é obrigatório'),
});

export type PhoneSchema = z.infer<typeof phoneSchema>;
export type OrderIdSchema = z.infer<typeof orderIdSchema>;

const ORDER_ID_FORM_DEFAULT_VALUEs: OrderIdSchema = {
  orderId: '',
};

const PHONE_FORM_DEFAUL_VALUES: PhoneSchema = {
  phone: '',
};

export const MyOrdersPage = () => {
  const { isFetching, user } = useAuth();
  const [searchOption, setSearchOption] = useState<SearchOrdersInput>(
    {} as SearchOrdersInput,
  );
  const navigate = useNavigate();
  const phoneForm = useForm<PhoneSchema>({
    resolver: zodResolver(phoneSchema),
    defaultValues: PHONE_FORM_DEFAUL_VALUES,
  });
  const orderIdForm = useForm<OrderIdSchema>({
    resolver: zodResolver(orderIdSchema),
    defaultValues: ORDER_ID_FORM_DEFAULT_VALUEs,
  });

  const { data: ordersData } = useSearchOrdersQuery(searchOption);

  const handleSubmitPhoneForm: SubmitHandler<PhoneSchema> = (data) => {
    setSearchOption({ search: 'goph', phone: data.phone });
    phoneForm.reset(PHONE_FORM_DEFAUL_VALUES);
  };

  const handleSubmitOrderIdForm: SubmitHandler<OrderIdSchema> = (data) => {
    setSearchOption({ search: 'goid', id: data.orderId });
    orderIdForm.reset(ORDER_ID_FORM_DEFAULT_VALUEs);
  };

  const handleSubmitUserId = () => {
    if (!user) {
      toast.info('Faça seu login, para consultar!');
      navigate('/login');
      return;
    }
    setSearchOption({ search: 'gouid', userId: user.id });
  };

  const handleResetSearch = () => {
    setSearchOption({} as SearchOrdersInput);
    phoneForm.reset(PHONE_FORM_DEFAUL_VALUES);
    orderIdForm.reset(ORDER_ID_FORM_DEFAULT_VALUEs);
  };

  useEffect(() => {
    console.log('SEARCH: ', searchOption);
    console.log('PEDIDOS: ', ordersData);
  }, [searchOption, ordersData]);

  const isAuthenticated = false;

  if (isFetching) {
    return (
      <div className="mt-20 flex min-h-[calc(100vh-80px)] w-full flex-col items-center bg-slate-100">
        <div className="flex h-32 w-full justify-center bg-amber-500">
          <h2 className="mt-4 text-3xl font-bold text-white">Meus Pedidos</h2>
        </div>
        <div className="-mt-10 flex w-120 flex-col items-center rounded-xl bg-white p-5 shadow-sm"></div>
      </div>
    );
  }

  if (ordersData) {
    const orders = Array.isArray(ordersData) ? ordersData : [ordersData];
    return <MyOrders orders={orders} onResetSearch={handleResetSearch} />;
  }

  return (
    <SearchOrdersForm
      phoneForm={phoneForm}
      orderIdForm={orderIdForm}
      isAuthenticated={isAuthenticated}
      onSubmitPhone={handleSubmitPhoneForm}
      onSubmitOrderId={handleSubmitOrderIdForm}
      onSubmitUserId={handleSubmitUserId}
    />
  );
};
