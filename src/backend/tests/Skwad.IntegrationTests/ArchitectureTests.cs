using NetArchTest.Rules;
using Skwad.Application;
using Skwad.Domain;
using Skwad.Infrastructure;

namespace Skwad.IntegrationTests;

public sealed class ArchitectureTests
{
    [Fact]
    public void DomainDoesNotDependOnOuterLayers()
    {
        var result = Types.InAssembly(typeof(IDomainMarker).Assembly)
            .Should().NotHaveDependencyOnAny("Skwad.Application", "Skwad.Infrastructure", "Skwad.Api")
            .GetResult();

        Assert.True(result.IsSuccessful, string.Join(", ", result.FailingTypeNames ?? []));
    }

    [Fact]
    public void ApplicationDoesNotDependOnInfrastructureOrApi()
    {
        var result = Types.InAssembly(typeof(IApplicationMarker).Assembly)
            .Should().NotHaveDependencyOnAny("Skwad.Infrastructure", "Skwad.Api")
            .GetResult();

        Assert.True(result.IsSuccessful, string.Join(", ", result.FailingTypeNames ?? []));
    }

    [Fact]
    public void InfrastructureDoesNotDependOnApi()
    {
        var result = Types.InAssembly(typeof(IInfrastructureMarker).Assembly)
            .Should().NotHaveDependencyOn("Skwad.Api")
            .GetResult();

        Assert.True(result.IsSuccessful, string.Join(", ", result.FailingTypeNames ?? []));
    }

    [Theory]
    [InlineData("Domain")]
    [InlineData("Application")]
    public void CoreDoesNotDependOnFrameworksOrHttpClient(string layer)
    {
        var assembly = layer == "Domain"
            ? typeof(IDomainMarker).Assembly
            : typeof(IApplicationMarker).Assembly;
        var result = Types.InAssembly(assembly)
            .Should().NotHaveDependencyOnAny("Microsoft.AspNetCore", "Microsoft.EntityFrameworkCore", "System.Net.Http")
            .GetResult();

        Assert.True(result.IsSuccessful, string.Join(", ", result.FailingTypeNames ?? []));
    }
}
