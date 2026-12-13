function GetApiResult() {
  return function (_: any, __: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      const response = await originalMethod.apply(this, args);
      return response.data.result;
    };

    return descriptor;
  };
}

export default GetApiResult;
